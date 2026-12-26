makeLesson("S421", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Giờ",
        23
      ],
      [
        "set",
        "Phút",
        0
      ],
      [
        "send",
        "Xem"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Giờ",
        [
          "mod",
          [
            "+",
            [
              "var",
              "Giờ"
            ],
            1
          ],
          24
        ]
      ],
      [
        "set",
        "Phút",
        0
      ],
      [
        "send",
        "Xem"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Phút",
        [
          "-",
          30,
          [
            "var",
            "Phút"
          ]
        ]
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Phút"
          ],
          0
        ],
        [
          [
            "set",
            "Giờ",
            [
              "mod",
              [
                "+",
                [
                  "var",
                  "Giờ"
                ],
                1
              ],
              24
            ]
          ]
        ]
      ],
      [
        "send",
        "Xem"
      ]
    ],
    [
      3,
      [
        "receive",
        "Xem"
      ],
      [
        "dir",
        [
          "×",
          [
            "var",
            "Phút"
          ],
          6
        ]
      ]
    ],
    [
      4,
      [
        "receive",
        "Xem"
      ],
      [
        "dir",
        [
          "+",
          [
            "×",
            [
              "mod",
              [
                "var",
                "Giờ"
              ],
              12
            ],
            30
          ],
          [
            "/",
            [
              "var",
              "Phút"
            ],
            2
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Giờ",
    "Phút"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2
      ],
      "kind": "variable",
      "wrong": [
        "dir",
        [
          "×",
          [
            "mod",
            [
              "var",
              "Giờ"
            ],
            12
          ],
          30
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Giờ": 23,
    "Phút": 30,
    "fourthDir": 180,
    "fifthDir": -15
  },
  "hint": "Một phần tư giờ:Thử phút 15, 30, 45 và tính góc.",
  "positions": [
    [
      -160,
      -85
    ],
    [
      160,
      -85
    ],
    [
      0,
      10
    ],
    [
      0,
      10
    ],
    [
      0,
      10
    ]
  ],
  "upright": false,
  "sizes": [
    28,
    29,
    100,
    80,
    55
  ],
  "layers": [
    3,
    4,
    1,
    2,
    5
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bạn nhỏ chọn giờ đầu 0–23 (ban đầu 23:00), mỗi lần tăng 1 giờ và đặt phút về 0. Bấm Đồng hồ để đi thêm nửa giờ: kim dài quay 180°, kim ngắn đi 15°, qua 23:30 đến 0:00. Hai biến Giờ, Phút báo giờ thật.",
    "call": "Báo cả giờ đổi ngày nếu qua 12 giờ đêm",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Giờ": 23,
          "Phút": 30,
          "fourthDir": 180,
          "fifthDir": -15
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Giờ": 0,
          "Phút": 0,
          "fourthDir": 0,
          "fifthDir": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Giờ": 1,
          "Phút": 30,
          "fourthDir": 180,
          "fifthDir": 45
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Giờ": 0,
          "Phút": 0,
          "fifthDir": 0
        }
      }
    ]
  },
  "rotationStyle": "all around"
});
