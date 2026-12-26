makeLesson("S282", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Tên",
        "An"
      ],
      [
        "set",
        "Khẩn",
        0
      ],
      [
        "set",
        "Chờ",
        0
      ],
      [
        "set",
        "Kết quả",
        "Chờ"
      ],
      [
        "set",
        "Bận",
        0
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
            "either",
            [
              "=",
              [
                "var",
                "Tên"
              ],
              "An"
            ],
            [
              [
                "set",
                "Tên",
                ""
              ]
            ],
            [
              [
                "set",
                "Tên",
                "An"
              ]
            ]
          ]
        ]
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
            "Khẩn",
            [
              "-",
              1,
              [
                "var",
                "Khẩn"
              ]
            ]
          ],
          [
            "nextCostume"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -150,
        55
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
            "go",
            -150,
            55
          ],
          [
            "set",
            "Chờ",
            0
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Tên"
              ],
              ""
            ],
            [
              [
                "glide",
                0.3,
                0,
                60
              ],
              [
                "set",
                "Kết quả",
                "Thiếu tên"
              ]
            ],
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Khẩn"
                  ],
                  0
                ],
                [
                  [
                    "set",
                    "Chờ",
                    1
                  ],
                  [
                    "set",
                    "Kết quả",
                    "Đang chờ"
                  ],
                  [
                    "wait",
                    1
                  ]
                ]
              ],
              [
                "glide",
                0.3,
                150,
                55
              ],
              [
                "set",
                "Kết quả",
                "Đã gửi"
              ]
            ]
          ],
          [
            "set",
            "Bận",
            0
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Tên",
    "Khẩn",
    "Chờ",
    "Kết quả",
    "Bận"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận"
  ],
  "bugs": [
    {
      "path": [
        5,
        2,
        2,
        3,
        3,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Khẩn"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khẩn": 1,
    "Chờ": 0,
    "Kết quả": "Đã gửi",
    "thirdX": 150,
    "Bận": 0
  },
  "hint": "Hai tên:Cho phép chọn An hoặc Bình và hai đích.",
  "positions": [
    [
      -150,
      -55
    ],
    [
      150,
      -55
    ],
    [
      -150,
      55
    ],
    [
      0,
      -120
    ],
    [
      0,
      60
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    75,
    100,
    100
  ],
  "layers": [
    3,
    3,
    4,
    4,
    2
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bạn nhỏ chọn tên An hoặc bỏ trống. Bấm Dấu khẩn bật/tắt. Bấm Lá thư gửi: có tên thì thư thường chờ 1 giây rồi đi; thư khẩn đi ngay. Thiếu tên, dù khẩn, thư về bàn kiểm ở giữa. Chờ hết lượt rồi chọn lại.",
    "call": "Thư thiếu tên trở về bàn kiểm",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "delay": 0.75
          }
        ],
        "expect": {
          "Khẩn": 1,
          "Chờ": 0,
          "Kết quả": "Đã gửi",
          "thirdX": 150,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "delay": 1.8
          }
        ],
        "expect": {
          "Khẩn": 0,
          "Chờ": 1,
          "Kết quả": "Đã gửi",
          "thirdX": 150,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 3
          },
          {
            "actor": 2
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "Khẩn": 1,
          "Chờ": 0,
          "Kết quả": "Thiếu tên",
          "thirdX": 0,
          "Bận": 0
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 2
          },
          {
            "delay": 0.7
          }
        ],
        "expect": {
          "Khẩn": 0,
          "Chờ": 0,
          "Kết quả": "Thiếu tên",
          "thirdX": 0
        }
      }
    ]
  },
  "varPositions": {
    "Tên": [
      6,
      6
    ],
    "Khẩn": [
      130,
      6
    ],
    "Chờ": [
      260,
      6
    ],
    "Kết quả": [
      6,
      34
    ]
  },
  "printCompact": true
});
