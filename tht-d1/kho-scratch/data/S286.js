makeLesson("S286", {
  "scripts": [
    [
      3,
      [
        "flag"
      ],
      [
        "set",
        "Phiên",
        1
      ],
      [
        "set",
        "Lượt",
        0
      ],
      [
        "set",
        "Thỏ chạy",
        0
      ],
      [
        "set",
        "Rùa chạy",
        0
      ],
      [
        "set",
        "Bận",
        0
      ],
      [
        "set",
        "Tiếp",
        "Thỏ"
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "go",
        -160,
        50
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        -160,
        -45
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
            "Bận",
            1
          ],
          [
            "together",
            "Chạy lượt"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Chạy lượt"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Phiên"
          ],
          1
        ],
        [
          [
            "send",
            "Thỏ chạy"
          ],
          [
            "add",
            "Thỏ chạy",
            1
          ]
        ],
        [
          [
            "send",
            "Rùa chạy"
          ],
          [
            "add",
            "Rùa chạy",
            1
          ]
        ]
      ],
      [
        "add",
        "Lượt",
        1
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Lượt"
          ],
          3
        ],
        [
          [
            "set",
            "Lượt",
            0
          ],
          [
            "set",
            "Phiên",
            [
              "-",
              3,
              [
                "var",
                "Phiên"
              ]
            ]
          ],
          [
            "either",
            [
              "=",
              [
                "var",
                "Phiên"
              ],
              1
            ],
            [
              [
                "set",
                "Tiếp",
                "Thỏ"
              ]
            ],
            [
              [
                "set",
                "Tiếp",
                "Rùa"
              ]
            ]
          ]
        ]
      ],
      [
        "send",
        "Tiếp"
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
        "receive",
        "Thỏ chạy"
      ],
      [
        "glide",
        0.28,
        [
          "+",
          [
            "pos"
          ],
          20
        ],
        50
      ]
    ],
    [
      1,
      [
        "receive",
        "Rùa chạy"
      ],
      [
        "glide",
        0.28,
        [
          "+",
          [
            "pos"
          ],
          20
        ],
        -45
      ]
    ],
    [
      2,
      [
        "receive",
        "Tiếp"
      ],
      [
        "say",
        [
          "join",
          "Tiếp: ",
          [
            "var",
            "Tiếp"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Phiên",
    "Lượt",
    "Thỏ chạy",
    "Rùa chạy",
    "Bận",
    "Tiếp"
  ],
  "lists": {},
  "hiddenVars": [
    "Bận",
    "Phiên"
  ],
  "bugs": [
    {
      "path": [
        4,
        4,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Lượt"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Phiên": 2,
    "Lượt": 0,
    "Thỏ chạy": 3,
    "Rùa chạy": 0,
    "x": -100,
    "other": -160,
    "Tiếp": "Rùa"
  },
  "hint": "Đổi lượt:Thử bốn lượt/phiên và bước 15.",
  "positions": [
    [
      -160,
      50
    ],
    [
      -160,
      -45
    ],
    [
      160,
      -105
    ],
    [
      0,
      -125
    ]
  ],
  "upright": true,
  "sizes": [
    30,
    30,
    29,
    78
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm nút Chạy. Mỗi lượt hợp lệ chỉ bạn đang giữ phiên tiến 20 bước. Ba lượt xong mới nhường cho bạn kia. Không tính bấm trong lúc đang lướt. Thẻ số đọc tên bạn tiếp theo. Cờ xanh đặt lại đường chạy.",
    "call": "Hiện tên người giữ lượt tiếp theo",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Phiên": 2,
          "Lượt": 0,
          "Thỏ chạy": 3,
          "Rùa chạy": 0,
          "x": -100,
          "other": -160,
          "Tiếp": "Rùa"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Phiên": 1,
          "Lượt": 2,
          "Thỏ chạy": 2,
          "x": -120,
          "Tiếp": "Thỏ"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Phiên": 2,
          "Lượt": 1,
          "Thỏ chạy": 3,
          "Rùa chạy": 1,
          "other": -140
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 3
          },
          {
            "delay": 0.4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          },
          {
            "actor": 3
          },
          {
            "delay": 0.4
          }
        ],
        "expect": {
          "Phiên": 1,
          "Lượt": 0,
          "Thỏ chạy": 3,
          "Rùa chạy": 3,
          "other": -100,
          "Tiếp": "Thỏ"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "burst": {
              "actor": 3,
              "count": 3
            }
          },
          {
            "delay": 0.65
          }
        ],
        "expect": {
          "Phiên": 1,
          "Lượt": 1,
          "Thỏ chạy": 1,
          "Rùa chạy": 0,
          "x": -140,
          "Bận": 0
        }
      }
    ]
  },
  "printCompact": true
});
