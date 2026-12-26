makeLesson("S126", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mã",
        ""
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "go",
        -125,
        -70
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "set",
        "Mã",
        ""
      ],
      [
        "set",
        "Số",
        0
      ],
      [
        "set",
        "Đúng",
        0
      ],
      [
        "go",
        -125,
        -70
      ],
      [
        "send",
        "Làm lại"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "receive",
        "Làm lại"
      ],
      [
        "wear",
        "Một"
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
          "<",
          [
            "var",
            "Số"
          ],
          3
        ],
        [
          [
            "set",
            "Mã",
            [
              "join",
              [
                "var",
                "Mã"
              ],
              "N"
            ]
          ],
          [
            "send",
            "Đọc"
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
          "<",
          [
            "var",
            "Số"
          ],
          3
        ],
        [
          [
            "set",
            "Mã",
            [
              "join",
              [
                "var",
                "Mã"
              ],
              "D"
            ]
          ],
          [
            "wear",
            "Hai"
          ],
          [
            "send",
            "Đọc"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "receive",
        "Đọc"
      ],
      [
        "add",
        "Số",
        1
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Số"
          ],
          3
        ],
        [
          [
            "either",
            [
              "=",
              [
                "var",
                "Mã"
              ],
              "NDN"
            ],
            [
              [
                "set",
                "Đúng",
                1
              ],
              [
                "glide",
                0.6,
                125,
                -70
              ],
              [
                "say",
                "Đúng mã"
              ]
            ],
            [
              [
                "say",
                "Sai mã"
              ]
            ]
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mã",
    "Số",
    "Đúng"
  ],
  "lists": {},
  "hiddenVars": [
    "Số"
  ],
  "bugs": [
    {
      "path": [
        6,
        3,
        2,
        0,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Mã"
        ],
        "DNN"
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mã": "NDN",
    "Đúng": 1,
    "x": 125
  },
  "hint": "Mã mới:Thử D-N-D và sửa điều kiện.",
  "positions": [
    [
      -125,
      -70
    ],
    [
      -100,
      90
    ],
    [
      105,
      90
    ]
  ],
  "upright": true,
  "sizes": [
    45,
    38,
    45
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Gõ mã bằng hai nút hình: Chuông là ngắn (N), Phao là dài (D). Mẫu cần N-D-N. Mỗi bấm nối đúng ký tự vào Mã. Đủ ba ký tự, thuyền đi nếu trùng mẫu; sai thì ở bến. Bấm thuyền để thử lại. Không cần loa.",
    "call": "Phao sáng theo từng tiếng đã hiểu",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 0.9
          }
        ],
        "expect": {
          "Mã": "NDN",
          "Đúng": 1,
          "x": 125
        }
      },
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
            "actor": 1
          },
          {
            "delay": 1
          }
        ],
        "expect": {
          "Mã": "DNN",
          "Đúng": 0,
          "x": -125
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Mã": "ND",
          "Đúng": 0,
          "x": -125
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 0.9
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Mã": "",
          "Đúng": 0,
          "x": -125
        }
      }
    ]
  }
});
