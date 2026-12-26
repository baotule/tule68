makeLesson("S222", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Ngày",
        2
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Ngày",
        [
          "+",
          2,
          [
            "mod",
            [
              "var",
              "Ngày"
            ],
            6
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Mật"
      ]
    ],
    [
      0,
      [
        "receive",
        "Mật"
      ],
      [
        "set",
        "Mật",
        0
      ],
      [
        "set",
        "Đếm",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "repeat",
        [
          "var",
          "Ngày"
        ],
        [
          [
            "add",
            "Đếm",
            1
          ],
          [
            "if",
            [
              "not",
              [
                "=",
                [
                  "var",
                  "Đếm"
                ],
                3
              ]
            ],
            [
              [
                "glide",
                0.2,
                20,
                -15
              ],
              [
                "add",
                "Mật",
                3
              ],
              [
                "glide",
                0.2,
                -140,
                -45
              ]
            ]
          ],
          [
            "push",
            [
              "var",
              "Mật"
            ],
            "Dãy"
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Mật: ",
          [
            "var",
            "Mật"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Ngày",
    "Mật",
    "Đếm"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Đếm"
  ],
  "bugs": [
    {
      "path": [
        3,
        5,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "if",
        [
          "=",
          1,
          1
        ],
        [
          [
            "glide",
            0.2,
            20,
            -15
          ],
          [
            "add",
            "Mật",
            3
          ],
          [
            "glide",
            0.2,
            -140,
            -45
          ]
        ]
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Ngày": 4,
    "Mật": 9,
    "list": "3,6,6,9",
    "x": -140
  },
  "hint": "Thêm lịch nghỉ:Cho Ong nghỉ cả ngày thứ 5.",
  "positions": [
    [
      -140,
      -45
    ],
    [
      170,
      -125
    ],
    [
      20,
      20
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    26,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Hoa chọn 2, 4 hoặc 6 ngày. Bạn nhỏ mở lượt; Ong bay ra hoa từng ngày làm việc, mỗi ngày được 3 giọt. Ngày thứ 3 nghỉ. Danh sách ghi tổng tích lũy sau từng ngày. Chờ hết lượt trước khi đổi số ngày.",
    "call": "Bảng mật tăng đều trừ ngày nghỉ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 2.1
          }
        ],
        "expect": {
          "Ngày": 4,
          "Mật": 9,
          "list": "3,6,6,9",
          "x": -140
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 1.3
          }
        ],
        "expect": {
          "Ngày": 2,
          "Mật": 6,
          "list": "3,6"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 3.1
          }
        ],
        "expect": {
          "Ngày": 6,
          "Mật": 15,
          "list": "3,6,6,9,12,15"
        }
      }
    ]
  },
  "visibleLists": {
    "Dãy": [
      315,
      6,
      155,
      105
    ]
  }
});
