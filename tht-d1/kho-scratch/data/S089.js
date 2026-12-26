makeLesson("S089", {
  "scripts": [
    [
      1,
      [
        "flag"
      ],
      [
        "set",
        "Còn",
        4
      ],
      [
        "set",
        "Cách",
        "Chưa"
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Phút",
        0
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Phút",
            [
              "+",
              1,
              [
                "mod",
                [
                  "var",
                  "Phút"
                ],
                3
              ]
            ]
          ],
          [
            "set",
            "Còn",
            [
              "item",
              [
                "var",
                "Phút"
              ],
              "Giờ"
            ]
          ],
          [
            "say",
            [
              "join",
              "Còn ",
              [
                "var",
                "Còn"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "set",
            "Cách",
            "Đi bộ"
          ],
          [
            "send",
            "Tới"
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Bận"
          ],
          0
        ],
        [
          [
            "set",
            "Bận",
            1
          ],
          [
            "set",
            "Cách",
            "Chờ xe"
          ],
          [
            "send",
            "Tới"
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Tới"
      ],
      [
        "go",
        -150,
        -55
      ],
      [
        "set",
        "Đến",
        0
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Cách"
          ],
          "Đi bộ"
        ],
        [
          [
            "glide",
            1.5,
            150,
            -55
          ],
          [
            "set",
            "Đến",
            5
          ]
        ],
        [
          [
            "wait",
            1.2
          ],
          [
            "glide",
            0.6,
            150,
            -55
          ],
          [
            "set",
            "Đến",
            6
          ]
        ]
      ],
      [
        "send",
        "Ga"
      ]
    ],
    [
      3,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      3,
      [
        "receive",
        "Ga"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Đến"
          ],
          [
            "var",
            "Còn"
          ]
        ],
        [
          [
            "wear",
            "Ba"
          ],
          [
            "say",
            "Lỡ chuyến"
          ]
        ],
        [
          [
            "wear",
            "Hai"
          ],
          [
            "say",
            "Kịp chuyến"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Còn",
    "Cách",
    "Đến",
    "Bận",
    "Phút"
  ],
  "lists": {
    "Giờ": [
      5,
      7,
      4
    ]
  },
  "hiddenVars": [
    "Bận",
    "Phút"
  ],
  "bugs": [
    {
      "path": [
        6,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "not",
        [
          "<",
          [
            "var",
            "Đến"
          ],
          [
            "var",
            "Còn"
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Còn": 5,
    "Cách": "Đi bộ",
    "Đến": 5,
    "x": 150,
    "say": "Kịp chuyến",
    "fourthWear": 2
  },
  "hint": "Điều chỉnh:Thêm phương án xe đạp 4 phút.",
  "positions": [
    [
      -150,
      -55
    ],
    [
      0,
      100
    ],
    [
      0,
      -55
    ],
    [
      150,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    32,
    40,
    65,
    70
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Tàu rời ga sau 4, 5 hoặc 7 phút (bấm Đồng hồ đổi). Bấm Trạm nghỉ để chờ xe 4 phút rồi đi xe 2 phút; bấm Bạn nhỏ để đi bộ 5 phút. Khi tới ga so với thời gian còn; đúng giờ vẫn kịp. Bấm lại sau chuyến để thử cách khác; 1 phút mô phỏng là 0,3 giây.",
    "call": "Bạn kể mình tới ga bằng cách nào",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 0
          },
          {
            "delay": 2.2
          }
        ],
        "expect": {
          "Còn": 5,
          "Cách": "Đi bộ",
          "Đến": 5,
          "x": 150,
          "say": "Kịp chuyến",
          "fourthWear": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 2.4
          }
        ],
        "expect": {
          "Còn": 4,
          "Cách": "Chờ xe",
          "Đến": 6,
          "say": "Lỡ chuyến",
          "fourthWear": 3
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
            "actor": 2
          },
          {
            "delay": 2.4
          }
        ],
        "expect": {
          "Còn": 7,
          "Đến": 6,
          "say": "Kịp chuyến",
          "fourthWear": 2
        }
      }
    ]
  }
});
